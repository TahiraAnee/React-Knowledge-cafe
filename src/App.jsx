import Header from './components/Header/Header'

import './App.css'
import Blogs from './components/Blogs/Blogs'
import Bookmarks from './components/Bookmarks/Bookmarks'
import { useState } from 'react'

function App() {
  
  const [bookmarks,setBookmarks]=useState([]);
  const [readingtime,setReadingtime]=useState(0);

  const handleBookmark =blog=>{
     const newBookmark=[...bookmarks,blog];
    setBookmarks(newBookmark);
    //console.log("clicked");

  }

  const handleMarkAsRead=(id,time)=>{
  //  console.log('markes as read',time);
    setReadingtime(readingtime+time);
    // remove the read blog from bookmark

    const remainingBookmarks =bookmarks.filter(bookmark=>bookmark.id!==id)
    setBookmarks(remainingBookmarks);
  }

  return (
    <>
    <Header></Header>
     <div className='md:flex max-w-7xl mx-auto'>
      <Blogs handleMarkAsRead={handleMarkAsRead} handleBookmark={handleBookmark}></Blogs>
      <Bookmarks bookmarks={bookmarks} readingtime={readingtime}></Bookmarks>
     </div>
    </>
  )
}

export default App
