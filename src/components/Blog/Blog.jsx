import PropTypes from 'prop-types'; 
import { CiBookmark } from "react-icons/ci";
const Blog = ({blog,handleBookmark,handleMarkAsRead}) => {
    const {id,title,cover,reading_time,author_name,author_img,posted_date,hashtags}=blog;

    return (
        <div className='mb-20 space-y-4'>
            <img  className='w-full mb-8' src={cover} alt={`Cover picture of the ${title}`}/>
            <div className='flex justify-between mb-4 '>
                <div className='flex'>
                    <img className='w-14' src={author_img} alt="" />
                    <div className='ml-6'>
                        <h3 className='text-2xl'>{author_name}</h3>
                        <p>{posted_date}</p>
                    </div>
                </div>
                <div>
                    <span>{reading_time} min read</span>
                    <button 
                            onClick={() => {
                           // console.log("Button clicked!"); // Debugging line
                            handleBookmark(blog);
                        }} className='ml-2 text-red-600 text-2xl'><CiBookmark /></button>
                </div>
            </div>
            <h2 className="text-4xl">Title: {title}</h2>
            <p>
                {
                    hashtags.map((hash,idx)=><span key={idx}><a href="">{hash} </a></span>)
                }
            </p>
            <button 
            onClick={()=>handleMarkAsRead(id,reading_time)}
            className='text-purple-800 font-bold underline'>Mark as read</button>
        </div>
    );
};

Blog.proptypes={
    blog:PropTypes.object.isRequired,
    handleBookmark:PropTypes.func,
    handleMarkAsRead:PropTypes.func
}
export default Blog;