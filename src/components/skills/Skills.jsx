import Backend from "./Backend";
import Frontend from "./Frontend";
import Automation from "./Automation";
import ProductTools from "./ProductTools";

import "./skills.css";

const Skills = () => {
    return (
        <section
            className="skills section"
            id="skills"
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            <h2 className="section__title">Technical Expertise</h2>

            <span
                className="section__subtitle"
                style={{
                    maxWidth: "700px",
                    textAlign: "center",
                }}
            >
                Technologies, platforms, and tools I use to build web applications,
                automate business processes, integrate AI solutions, and support product
                development from idea to production.
            </span>

            <div className="skills__container container grid">
                <Frontend />
                <Backend />
                <Automation />
                <ProductTools />
            </div>
        </section>
    );
};

export default Skills;