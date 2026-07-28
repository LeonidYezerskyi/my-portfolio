import Works from "./Works";
import "./work.css";

const Work = () => {
    return (
        <section className="work section" id="portfolio">
            <h2 className="section__title">Portfolio</h2>

            <span
                className="section__subtitle"
                style={{
                    maxWidth: "700px",
                    textAlign: "center",
                    margin: "0 auto",
                }}
            >
                Commercial products, AI automation solutions, backend services, and
                personal projects demonstrating my experience in full-stack
                development and business process automation.
            </span>
            <div className="work__content">
                <Works />
            </div>
        </section>
    );
};

export default Work;