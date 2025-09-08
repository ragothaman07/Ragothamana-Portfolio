import { motion } from "framer-motion";

const ProjectModal = ({
  title,
  description,
  subDescription,
  image,
  tags,
  href,
  closeModal,
}) => {
  // Stop click propagation inside modal
  const handleModalClick = (e) => e.stopPropagation();

  return (
    <div
      className="absolute top-0 left-0 w-full h-full z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      style={{ minHeight: "100vh" }}
      onClick={closeModal} // Clicking outside modal closes it
    >
      <motion.div
        className="relative max-w-xl mx-4 border shadow-sm rounded-2xl bg-white border-gray-300"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={handleModalClick} // Prevent outside click closing when clicking inside
      >
        {/* Exit button */}
        <button
          onClick={closeModal}
          className="absolute top-3 right-3 text-black font-bold text-xl hover:text-red-500"
        >
          ×
        </button>

        <div className="p-5 text-black">
          {/* Title */}
          <h5 className="mb-3 text-2xl font-semibold">{title}</h5>

          {/* Description */}
          <p className="mb-4 text-base font-normal">{description}</p>

          {/* Sub descriptions */}
          {subDescription.map((subDesc, index) => (
            <p key={index} className="mb-3 text-base font-normal">
              {subDesc}
            </p>
          ))}

          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-3">
              {tags.map((tag) => (
                <img
                  key={tag.id}
                  src={tag.path}
                  alt={tag.name}
                  className="w-9 h-9 rounded-lg hover:-translate-y-1 transition-transform duration-200"
                />
              ))}
            </div>

            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base font-medium cursor-pointer hover:-translate-y-1 transition-transform duration-200"
              >
                View Project
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectModal;
