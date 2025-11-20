import './styles.css';
import beamIcon from './beam_icon.webp';
import userImg from './user.jpg';
import podcastBg from './podcast.jpg';
import aiThumb from './ai.avif';
import hqThumb from './hqdefault.avif';

export function HomePage(){
    return(
        <div>
    <header>
        <div className="header">
            <div className="nav-left">
                <img src={beamIcon} className="logo-img" alt="Beamhub logo" />
            </div>
            
            <div className="nav-center">
                <button className="hamburger"><i className="ri-menu-line"></i></button>
                <div className="nav-links">
                    <a href="#" title="Go to home page."><i className="ri-home-line"></i> Home</a>
                    <a href="#" title="Get live content."><i className="ri-live-line"></i> Live</a>
                    <a href="#" title="Know our creators."><i className="ri-user-follow-line"></i> Creators</a>
                    <a href="#" title="See our communities."><i className="ri-video-line"></i> Communities</a>
                </div>
                <div className="search-container">
                    <input type="text" placeholder="Search..." className="search-bar" />
                    <button type="submit" title="Submit query." className="search-btn">
                        <i className="ri-search-line"></i>
                    </button>
                </div>
               
            </div>
            
            <div className="nav-right">
                <button className="creator-btn" title="Become a content creator.">
                    Become a content creator.
                </button>
                <img src={userImg} className="user-icon" alt="User" />  
            </div>

        </div>
    </header>

    <section className="content">
        <img src={podcastBg} className="img-background" alt="Background" />
        <div className="podcast-player">
            <h2>AI Basics</h2>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/nVyD6THcvDQ?si=4T1UYjPIvYhqfxiB" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
    </section>

    <section className="video-metadata">
        <div className="video-info">
            <img src={userImg} alt="Creator image" className="creator-icon" />
            <div className="video-title">
                <h2>AI Basics</h2>
                <p>Jeff Su</p>
            </div>
        </div>

        <div className="video-stats">
            <div className="heart" title="Like this content.">
                <i className="ri-heart-fill"></i>
                <span>15K</span>
            </div>
            
            <div className="bookmark" title="Bookmark content.">
                <i className="ri-bookmark-fill"></i>
                <span>2K</span>
            </div>

            <div className="share" title="Share this content.">
                <i className="ri-share-fill"></i>
                <span>900</span>
            </div>
        </div>

        <div className="video-actions">
            <button className="subscribe-btn" title="Subscribe to this creator.">
                <i className="ri-user-add-fill"></i> Subscribe
            </button>
        </div>
        
    </section>

    <hr />
   
    <main className="main-content">
       
        <section className="comments">
            <div className="comments-header">
                <span>81 comments</span>
                <div className="sort-by">
                    <button>
                        <i className="ri-filter-line" title="Sort comments."></i>
                        <span title="Sort comments.">Sort by</span>
                    </button>
                </div>
            </div> 

            <div className="add-comment">
                <img src={userImg} alt="User avatar" className="comment-avatar" />
                <div className="whole-comment-structure">
                    <div className="commenting-struct">
                        <input type="text" placeholder="Add a public comment..." className="comment-input" />
                    </div>
                    <div className="comment-actions">
                        <button className="comment-cancel-btn">Cancel</button>
                        <button className="comment-btn" title="Submit your comment.">Comment</button>
                    </div>
                </div>
            </div>

            <hr />
            <br />
            
            <div className="comment">
                <img src={userImg} alt="User avatar" className="comment-avatar" />
                <div className="comment-content">
                    <div className="comment-header">
                        <p className="comment-author">@janedoe <span>• 22hrs ago</span> </p>
                        <button className="more-icon" title="Report">
                            <i className="ri-more-2-line"></i> 
                        </button>
                    </div>

                    <div className="comment-text">
                        <p className="comment-text">Great episode! Really enjoyed the insights on digital trends.</p>
                    </div>

                    <div className="actions">
                        <button>
                            <span className="thumb" title="like">
                                <i className="ri-thumb-up-line"></i> 
                            </span> 127
                        </button>

                        <button>
                            <span className="thumb" title="dislike">
                                <i className="ri-thumb-down-line"></i>
                            </span>
                        </button>
                        
                        <button>
                            <span className="Reply">Reply</span>
                        </button>
                        
                    </div>

                    <div className="replies">
                        <button className="view-replies">View replies</button>

                        <div className="reply">
                            <img src={userImg} alt="User avatar" className="comment-avatar small" />
                            <div className="comment-content">
                                <div className="comment-header">
                                    <p className="comment-author">@johnsmith <span>• 5hrs ago</span></p>
                                </div>
                                <div className="comment-text">
                                    <p>Totally agree with you! That part on AI was amazing.</p>
                                </div>
                                <div className="actions">
                                    <button><i className="ri-thumb-up-line"></i> 12</button>
                                    <button><i className="ri-thumb-down-line"></i></button>
                                    <button className="reply-btn">Reply</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>  
        </section>

        <aside className="related-videos">
            <div className="related-card">
                <img src={aiThumb} alt="Video 1 thumbnail" className="thumb" />
                <div className="related-info">
                    <h4 className="related-title">Exploring AI Tools in 2025</h4>
                    <p className="related-meta">TechVerse</p>
                    <p className="related-info">257K • 2 days ago </p>
                </div>
            </div>

            <div className="related-card">
                <img src={hqThumb} alt="Video 2 thumbnail" className="thumb" />
                <div className="related-info">
                    <h4 className="related-title">Israel Mbonyi - Unkebuke</h4>
                    <p className="related-meta">Israel Mbonyi </p>
                    <p className="related-info">117K • 3 days ago </p>
                </div>
            </div>
        </aside>
        
    </main>
</div>
    )
}