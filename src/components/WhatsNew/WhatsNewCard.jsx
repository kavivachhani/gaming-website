import PropTypes from "prop-types";

const WhatsNewCard = ({ image, title, description, icon, tag = "PC" }) => {
  return (
    <>
      <div className="sm:col-span-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          {/* Image */}
          <div>
            <img
              src={image}
              alt={title}
              className="w-full h-[200px] object-cover rounded-xl"
            />
          </div>

          {/* Content */}
          <div className="sm:col-span-2">
            {/* Tag */}
            <div className="inline-flex py-1 px-4 items-center gap-2 bg-gray-400/20 text-white rounded-md mb-3">
              {icon}
              {tag}
            </div>

            {/* Title */}
            <h1 className="text-lg font-semibold text-white mb-2">{title}</h1>
            <p className="text-sm text-white/70">{description}</p>
          </div>
        </div>
      </div>
    </>
  );
};

WhatsNewCard.propTypes = {
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired,
  tag: PropTypes.string,
};

export default WhatsNewCard;