import { useState } from "react";
import { ScanLine, Map, History, Eye, EyeOff } from "lucide-react";

const slides = [
    [ScanLine, "Leaf analysis", "Spot disease", "early.", "Upload a banana leaf photo to check for signs of disease."],
    [Map, "Farm management", "Know every", "plot.", "Organize your farms and keep plantation details together."],
    [History, "Scan history", "Follow each", "change.", "Review past diagnoses and compare results over time."]
];

export function FieldStory() {
    const [index, select] = useState(0);
    const [Icon, label, title, emphasis, detail] = slides[index];
    return <aside className="story" aria-label="BananaCare features">
        <div className="wordmark"><img src="/favicon.svg" alt="" width="40" height="40"/>BananaCare <span>AI</span></div>
        <div className="scope" key={index} aria-hidden="true">
            <i/><i/><i/><i/><div className="beam"/>
            <div className="pin"><svg width="74" height="46"><path d="M1 45 L45 1 H74" fill="none" stroke="currentColor"/></svg>
                <span><Icon size={17}/>{label}</span>
            </div>
        </div>
        <div className="caption">
            <div aria-live="polite"><h2>{title} <em>{emphasis}</em></h2><p>{detail}</p></div>
            <div className="steps">{slides.map((slide,i)=>
                <button type="button" key={slide[1]} aria-label={slide[1]} aria-pressed={index===i} onClick={()=>select(i)}/>
            )}</div>
        </div>
    </aside>;
}

export function Reveal({visible, toggle}) {
    const Icon = visible ? EyeOff : Eye;
    return <button className="reveal" type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={()=>toggle(!visible)}><Icon size={19}/></button>;
}
