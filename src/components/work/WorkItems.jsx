import { toast } from "react-toastify";

const WorkItems = ({ item }) => {
    const handleCodeClick = (e) => {
        if (item.urlGit === "private") {
            e.preventDefault();

            toast.info(
                "This repository is private. You can view the source code during a personal interview.",
            );
        }
    };

    const handleDemoClick = (e) => {
        if (item.title === "Letterpal") {
            e.preventDefault();

            toast.info(
                "Commercial AI-powered application for generating cover letters. The live demo is private and can be presented during a personal interview.",
                {
                    position: "top-right",
                    autoClose: 15000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    style: {
                        backgroundColor: "white",
                        width: "400px",
                        border: "none",
                        paddingRight: "40px",
                    },
                    progressStyle: {
                        backgroundColor: "rgba(112, 245, 3, 0.68)",
                    },
                    iconTheme: {
                        primary: "rgba(112, 245, 3, 0.68)",
                        secondary: "white",
                    },
                }
            );
        }
    };

    return (
        <div className="work__card" key={item.id}>
            <img src={item.image} alt={item.title} className="work__img" />

            <h3 className="work__title">{item.title}</h3>

            <p className="work__description">
                {item.description}
            </p>

            <div className="work__button-wrapper">
                {item.url && (
                    <button type="button" className="work__button-container">
                        <a
                            href={item.title === "Letterpal" ? "#" : item.url}
                            target="_blank"
                            rel="noreferrer"
                            className="work__button"
                            onClick={handleDemoClick}
                        >
                            Demo <i className="bx bx-right-arrow-alt work__button-icon"></i>
                        </a>
                    </button>
                )}

                <button type="button" className="work__button-container">
                    <a
                        href={item.urlGit === "private" ? "#" : item.urlGit}
                        target="_blank"
                        rel="noreferrer"
                        className="work__button"
                        onClick={handleCodeClick}
                    >
                        Code <i className="uil uil-github-alt"></i>
                    </a>
                </button>
            </div>
        </div>
    );
};

export default WorkItems;