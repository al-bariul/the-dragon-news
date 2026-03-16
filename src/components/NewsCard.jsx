import {
  FaEye,
  FaStar,
  FaRegStar,
  FaBookmark,
  FaShareAlt,
} from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const { title, rating, total_view, author, thumbnail_url, details, id } =
    news;

  const formattedDate = new Date(author.published_date).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );

  return (
    <div className="card bg-base-100 shadow-md rounded-xl">
      {/* Header */}
      <div className="flex items-center justify-between bg-base-200 px-4 py-3 rounded-t-xl">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h4 className="font-semibold text-sm">{author.name}</h4>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <div className="flex gap-3 text-gray-500">
          <FaBookmark className="cursor-pointer" />
          <FaShareAlt className="cursor-pointer" />
        </div>
      </div>

      {/* Body */}
      <div className="p-4 space-y-3">
        <h2 className="text-lg font-bold leading-snug">{title}</h2>

        <figure className="rounded-lg overflow-hidden">
          <img src={thumbnail_url} alt={title} className="w-full" />
        </figure>

        <p className="text-sm text-gray-600">
          {details.length > 180 ? details.slice(0, 180) + "..." : details}

          {/* Read More */}
          <Link
            to={`/news-details/${id}`}
            className="text-orange-600 font-medium cursor-pointer mt-2"
          >
            {" "}
            Read More
          </Link>
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 pb-4">
        <div className="flex items-center gap-1 text-orange-400">
          {[...Array(5)].map((_, index) =>
            index < rating.number ? (
              <FaStar key={index} />
            ) : (
              <FaRegStar key={index} />
            ),
          )}
          <span className="ml-2 text-sm text-gray-700">{rating.number}</span>
        </div>

        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
