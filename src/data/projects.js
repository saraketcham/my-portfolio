import client from "../assets/client.png"
import mystery from "../assets/mystery.png"
import todoable from "../assets/todoable.png"

const projects = [
  {
    id: 1,
    title: "Mystery in outerspace",
    description: "You are a researcher going to Mars when diasaster strikes, can you restore power without succumbing to the pressure?",
    skills: "html, css, bootstrap, javascript",
    image: mystery,
    link: "https://saraketcham.github.io/StoryGame/Example/index.html"
  },
    {
    id: 2,
    title: "Foster Youth Alliance Club",
    description: "A info website for a great club on campus",
    skills: "html, css, boostrap, user design",
    image: client,
    link: "https://saraketcham.github.io/FosterYouthAllianceClub/"
  },
      {
    id: 3,
    title: "ToDoAble",
    description: "A customized todo list i made",
    skills: "react, tailwind",
    image: todoable,
    link: "https://saraketcham.github.io/my-first-app/"
  },
]

export default projects;

