import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects'; 

function Work(){
    return (
        <div>
            <h2 className="m-4">My Work!</h2>
            <p>Here are some of the projects I have worked over the last few years!</p>
            <div>
                {projects.map(project => (
                    <ProjectCard 
                    key={project.id} 
                    title={project.title}
                    description={project.description}
                    date={project.date}
                    image={project.image}
                    link={project.link}
                    />
                ))}
            </div>
        </div>
    )
}
export default Work;