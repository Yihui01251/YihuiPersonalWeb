import { useEffect, useRef, useState } from "react";
import { categoryLabel } from "./ProjectCard";

// Figma「作品集/詳情」：{ 作品名稱 }、作品圖、{ 作品介紹 }，左右箭頭切換作品
// 使用原生 <dialog>：內建 Esc 關閉、焦點鎖定與背景不可互動
const ProjectModal = ({ project, views = null, onClose, onPrev, onNext }) => {
  const dialogRef = useRef(null);
  // 目前看的是哪一張圖；記在作品 id 上，換作品時自動回到第一張
  const [picked, setPicked] = useState({ id: null, index: 0 });
  const shotIndex = project && picked.id === project.id ? picked.index : 0;
  const shot = project?.gallery[shotIndex];
  // 記錄放大中的作品 id：切換或關閉作品後自然失效
  const [zoomedId, setZoomedId] = useState(null);
  const zoomed = Boolean(project) && zoomedId === project.id;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  const closeZoom = () => setZoomedId(null);

  const handleClose = () => {
    closeZoom();
    onClose();
  };

  // 放大檢視時，Esc 只收起放大圖，不關閉整個對話框
  const handleCancel = (e) => {
    if (!zoomed) return;
    e.preventDefault();
    closeZoom();
  };

  const handleKeyDown = (e) => {
    // 放大檢視時方向鍵用來平移圖片
    if (zoomed) return;
    if (e.key === "ArrowLeft") onPrev();
    if (e.key === "ArrowRight") onNext();
  };

  // 點擊對話框外的遮罩時關閉
  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) handleClose();
  };

  return (
    // 原生 dialog 以 showModal 開啟時本身就是互動元件；這裡的事件用於方向鍵切換與點擊遮罩關閉
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className="project-modal"
      onClose={handleClose}
      onCancel={handleCancel}
      onKeyDown={handleKeyDown}
      onClick={handleBackdropClick}
      aria-labelledby="project-modal-title"
    >
      {project && (
        <div className="project-modal-inner">
          <button type="button" className="project-modal-close" onClick={handleClose} aria-label="關閉">
            ×
          </button>

          <h2 id="project-modal-title" className="project-modal-title">
            {"{ "}
            {project.title}
            {" }"}
          </h2>
          <p className="project-modal-meta">
            {[
              project.type,
              project.category.map(categoryLabel).join(" / "),
              project.period,
              views === null ? null : `瀏覽 ${views} 次`,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          {project.role && (
            <p className="project-modal-role">
              <strong>角色：</strong>
              {project.role}
            </p>
          )}

          <div className="project-modal-media">
            <button type="button" className="project-modal-arrow" onClick={onPrev} aria-label="上一個作品">
              ‹
            </button>
            <div className="project-modal-screen">
              <button
                type="button"
                className="project-modal-zoom-trigger"
                onClick={() => setZoomedId(project.id)}
              >
                <img src={shot.src} alt={`${project.title}：${shot.caption}`} />
                <span className="project-modal-zoom-hint">點圖放大</span>
              </button>
            </div>
            <button type="button" className="project-modal-arrow" onClick={onNext} aria-label="下一個作品">
              ›
            </button>
          </div>

          <p className="project-modal-caption">
            {shot.caption}（{shotIndex + 1} / {project.gallery.length}）
          </p>
          <div className="project-modal-thumbs" role="group" aria-label="作品圖片">
            {project.gallery.map((item, i) => (
              <button
                key={item.src}
                type="button"
                className="project-modal-thumb"
                aria-label={item.caption}
                aria-pressed={i === shotIndex}
                onClick={() => setPicked({ id: project.id, index: i })}
              >
                <img src={item.src} alt="" />
              </button>
            ))}
          </div>

          <h3 className="project-modal-subtitle">{"{ 作品介紹 }"}</h3>
          <p className="project-modal-text">{project.summary}</p>

          <ul className="project-modal-list">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          {project.ai && (
            <p className="project-modal-ai">
              <strong>AI 應用：</strong>
              {project.ai}
            </p>
          )}

          <div className="tags-Container">
            {project.tech.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>

          {(project.links.demo || project.links.github) && (
            <div className="project-modal-links">
              {project.links.demo && (
                <a href={project.links.demo} target="_blank" rel="noreferrer" className="btn-primary">Demo</a>
              )}
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noreferrer" className="btn-outline">GitHub</a>
              )}
            </div>
          )}
          {zoomed && (
            <div className="project-modal-zoom">
              <button type="button" className="project-modal-zoom-close" onClick={closeZoom}>
                關閉放大圖
              </button>
              <div className="project-modal-zoom-scroll">
                <img src={shot.src} alt={`${project.title}：${shot.caption}（放大）`} />
              </div>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
};

export default ProjectModal;
