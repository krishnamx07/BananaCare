package com.bananacare;

import com.bananacare.controller.ChatController;
import com.bananacare.service.DiseaseRecommendationService;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.anything;
import static org.springframework.test.web.client.response.MockRestResponseCreators.*;

class ChatControllerTest {
    private final ChatController controller = new ChatController(new DiseaseRecommendationService(), "test", "test");
    private final RestClient.Builder builder = RestClient.builder().baseUrl("https://example.invalid");
    private final MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();

    private Map<?, ?> scan() {
        ReflectionTestUtils.setField(controller, "client", builder.build());
        var question = "Explain my banana leaf scan: Cordana Leaf Spot (99.54% confidence). What should I check next?";
        var response = controller.chat(new ChatController.Chat("English", List.of(question)), () -> "demo");
        server.verify();
        return (Map<?, ?>) response.getBody();
    }

    @Test void retriesTemporaryFailure() {
        server.expect(anything()).andRespond(withServerError());
        server.expect(anything()).andRespond(withSuccess("""
            {"candidates":[{"content":{"parts":[{"text":"Check for oval spots."}]}}]}
            """, MediaType.APPLICATION_JSON));
        String reply = scan().get("reply").toString();
        assertTrue(reply.contains("99.54%"));
        assertTrue(reply.contains("Check for oval spots."));
    }

    @Test void retriesEmptyCandidate() {
        server.expect(anything()).andRespond(withSuccess("""
            {"candidates":[{"finishReason":"MAX_TOKENS"}]}
            """, MediaType.APPLICATION_JSON));
        server.expect(anything()).andRespond(withSuccess("""
            {"candidates":[{"finishReason":"STOP","content":{"parts":[{"text":"Inspect nearby leaves."}]}}]}
            """, MediaType.APPLICATION_JSON));
        assertTrue(scan().get("reply").toString().contains("Inspect nearby leaves."));
    }

    @Test void labelsFallbackAfterTwoFailures() {
        server.expect(anything()).andRespond(withServerError());
        server.expect(anything()).andRespond(withServerError());
        assertEquals("scan-report", scan().get("source"));
    }
}
