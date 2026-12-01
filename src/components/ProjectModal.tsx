import { ExternalLink, Github, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Project } from '../types/portfolio';

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog) return;

    dialog.showModal();
    return () => dialog.close();
  }, [project]);

  if (!project) return null;

  return (
    <dialog
      className="native-project-dialog"
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article
        className={project.image ? 'project-modal' : 'project-modal text-only'}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close project details">
          <X size={20} />
        </button>
        {project.image ? (
          <div className="modal-media">
            <img src={project.image} alt={`Preview of ${project.title}`} />
          </div>
        ) : null}
        <div className="modal-content">
          <span className="eyebrow">Project details</span>
          <h3 id="project-modal-title">{project.title}</h3>
          <p>{project.longDescription}</p>

          <div className="tag-row">
            {project.technologies.map((technology) => (
              <span className="tag" key={technology}>
                {technology}
              </span>
            ))}
          </div>

          {project.videoUrl ? (
            <video className="modal-video" controls>
              <source src={project.videoUrl} type="video/mp4" />
              Your browser does not support HTML5 video.
            </video>
          ) : null}

          {project.gallery.length > 0 ? (
            <div className="gallery">
              {project.gallery.map((image) => (
                <img key={image} src={image} alt={`Screenshot of ${project.title}`} />
              ))}
            </div>
          ) : null}

          {!project.isPrivate && (project.demoUrl || project.repoUrl) ? (
            <div className="modal-actions">
              {project.demoUrl && (
                <a className="button primary" href={project.demoUrl} target="_blank" rel="noreferrer">
                  View demo
                  <ExternalLink size={17} />
                </a>
              )}
              {project.repoUrl && (
                <a className="button secondary" href={project.repoUrl} target="_blank" rel="noreferrer">
                  View source
                  <Github size={17} />
                </a>
              )}
            </div>
          ) : null}
        </div>
      </article>
    </dialog>
  );
}
