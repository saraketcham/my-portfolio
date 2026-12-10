import Card from "../components/Card";
import cards from "../data/cards.js";

function About(){
    return (
        <div>
            <h2 className="bg-yellow-200">About Me</h2>
            
            {cards.map(card => (
                <Card 
                key={card.id} 
                myTitle={card.myTitle} 
                mySubtitle={card.mySubtitle} 
                myBlurb={card.myBlurb} />
            ))}

        </div>
    )
}
export default About;