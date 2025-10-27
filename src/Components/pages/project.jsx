
import "../css/project.css";
import  {useScrollAnimation}  from "../hooks/scrollAnimation";
function Project(){
    useScrollAnimation("project", ".cards", "cards_active");
    return(
        <section id="project"> 
        <h1>PROJECT</h1>
            <div className="cards ">
                <img src="images/spotify.png" alt="" />
                <div className="overflow"><button>View Detils</button></div>
            </div>
            <div className="cards ">
                <img src="images/netflix.jpeg" alt="" />
                <div className="overflow"><button>View Detils</button></div>
            </div>
            <div className="cards ">
                <img src="images/whatsapp.jpge.webp" alt="" />
                <div className="overflow"><button>View Detils</button></div>
            </div>
            <div className="cards ">
                <img src="images/youtube.jpge.webp" alt="" />
                <div className="overflow"><button>View Detils</button></div>
            </div>
        </section>
    )
}
export default Project