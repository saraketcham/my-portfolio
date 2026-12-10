function Card({ myTitle, mySubtitle, myBlurb }) {


    return (
        <div>
            <h1>{myTitle}</h1>
            <h2>{mySubtitle}</h2>
            <p>{myBlurb}</p>
        </div>
    )
}

export default Card;