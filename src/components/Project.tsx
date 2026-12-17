import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import type { ProjectType } from "../assets/projects";

function Project({
  project,
  setIsModalOpen,
  setSelectedProject,
}: {
  project: ProjectType;
  setIsModalOpen: (isOpen: boolean) => void;
  setSelectedProject: (project: ProjectType) => void;
}) {
  function openModal() {
    setIsModalOpen(true);
    setSelectedProject(project);
  }

  return (
    <>
      <div>
        <div className="img-container">
          <img
            src={project.image}
            className="w-full h-full"
            alt={project.title}
            width={900}
            height={754}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="mt-3 flex flex-col gap-2 ps-0.5">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-description">{project.shortDescription}</p>
        </div>
        <ul className="tags">
          {project.tags.map((tag, index) => (
            <li className={tag.type} key={index}>
              {tag.name}
            </li>
          ))}
        </ul>
      </div>
      <div className="view-btn-container">
        <button type="button" className="view-btn" onClick={() => openModal()}>
          <span className="view-btn-label">
            View Details<span className="sr-only"> for {project.title}</span>
          </span>
          <span className="view-btn-icon" aria-hidden="true">
            <FaArrowUpRightFromSquare />
          </span>
        </button>
      </div>
    </>
  );
}
export default Project;
