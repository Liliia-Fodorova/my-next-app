import { Metadata } from "next";
export { title } from "node:process";

export const metadata: Metadata = {
    title: 'About page',
}

const About = () => {
    return <div>About</div>;
};

export default About;