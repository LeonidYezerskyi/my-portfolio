import { useState, useEffect } from "react";
import { projectsData, projectsNav } from "./Data";
import WorkItems from "./WorkItems";
import ButtonLoadMore from "../buttonLoadMore/ButtonLoadMore";

const PROJECTS_PER_PAGE = 6;

const Works = () => {
    const [item, setItem] = useState({ name: "all" });
    const [projects, setProjects] = useState([]);
    const [active, setActive] = useState(0);
    const [page, setPage] = useState(1);

    useEffect(() => {
        const filteredProjects =
            item.name === "all"
                ? projectsData
                : projectsData.filter((project) => project.category === item.name);

        setProjects(filteredProjects.slice(0, page * PROJECTS_PER_PAGE));
    }, [item, page]);

    const handleClick = (e, index) => {
        setItem({ name: e.target.textContent.toLowerCase() });
        setActive(index);
        setPage(1);
    };

    const onClickBtn = () => {
        setPage((prev) => prev + 1);
    };

    const totalProjects =
        item.name === "all"
            ? projectsData.length
            : projectsData.filter((project) => project.category === item.name).length;

    const showLoadMoreButton = projects.length < totalProjects;

    return (
        <>
            <div className="work__filters">
                {projectsNav.map((item, index) => (
                    <span
                        key={index}
                        onClick={(e) => handleClick(e, index)}
                        className={`${active === index ? "active-work" : ""} work__item`}
                    >
                        {item.name}
                    </span>
                ))}
            </div>

            <div className="work__container container grid">
                {projects.map((project) => (
                    <WorkItems key={project.id} item={project} />
                ))}
            </div>

            <div className="work_btn-load container">
                {showLoadMoreButton && (
                    <ButtonLoadMore onClick={onClickBtn} />
                )}
            </div>
        </>
    );
};

export default Works;