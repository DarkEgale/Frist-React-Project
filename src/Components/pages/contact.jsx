import '../css/contact.css'
import { Github, Facebook, Linkedin, Twitter, Whatsapp } from "react-bootstrap-icons";
export default function Contact(){
    return(
        <section id="contact">
            <h1>CONTACT</h1>
            <form action="">
                Name: <br />
                <input type="text" /><br />
                Email: <br />
                <input type="email" /><br />
                Massage: <br />
                <textarea></textarea><br />
                <input type="submit"value="Submit" />
            </form>
            <div className="Quick_Link">
                <h1>Quick Links</h1>
                <a href=""><div className="social"><button><Facebook size={30} color='blue'/></button><span>Facebook</span></div></a>
                <a href=""><div className="social"><button><Github size={30} color='white'/></button><span>GitHub</span></div></a>
                <a href=""><div className="social"><button><Linkedin size={30} color='blue'/></button><span>LinkDin</span></div></a>
                <a href=""><div className="social"><button><Twitter size={30} color='blue'/></button><span>Tweeter</span></div></a>
                <a href=""><div className="social"><button><Whatsapp size={30} color='green'/></button><span>Whatsapp</span></div></a>
            </div>
            <footer>&copy; MD SHIMUL HOSSEN</footer>
        </section>
    )
}