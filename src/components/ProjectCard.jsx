function ProjectCard(props) {


    return (
        <div className="border p-4 m-4 rounded shadow-lg">
            <h1 className="bg-purple-200 p-2 rounded">{props.title}</h1>
            <p className="m-2">{props.description}</p>
            <p className="border p-4 m-2">Skills demonstrated: {props.skills}</p>
            <img className="w-60 border rounded shadow-md m-2 mx-auto" src={props.image} alt={props.title} />
            <a className="bg-yellow-300 p-2 rounded inline-block mt-2 hover:bg-yellow-400" href={props.link}>Project Link</a>

        </div>
    )
}

export default ProjectCard;