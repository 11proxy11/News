import List from "../List/List";
import { mass } from "../mass/data";


export default function TechPage({setselectedItem}){
    const TechNews = mass.filter((item) => item.category === 'tech')
    return(
        <section>
            <h2>Technology</h2>
        <ul>
            {TechNews.map((news) => (
                <List key={news.name} {...news} onClick={() => setselectedItem(news)}/>
            ))}
        </ul>
        </section>
    )
}