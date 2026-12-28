import PageHead from "../components/PageHead.jsx";
import heroDetailBlog from "../assets/hero-detail-blog.jpg";
import { useSeo } from "../hooks/useSeo.js";

const DetailBlog = () => {
  useSeo({
    title: "Article | Ketharti Venture",
    description:
      "In-depth export notes, product specifications, and market insights from Ketharti Ventures Pvt. Ltd.",
    path: "/detail-blog",
  });

  return (
    <div>
      <PageHead
        standalone
        src={heroDetailBlog}
        title="Article"
        text="A closer look at sourcing, grading, packing, and global trade."
      />
    </div>
  );
};

export default DetailBlog;
