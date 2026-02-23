import List from "../List/List";
import { mass } from "../mass/data";
import './SpacePage.css'

export default function SpacePage({setselectedItem}){
    const SpaceNews = mass.filter((item) => item.category === 'space')
    return(
        <section>
        <h2>Space</h2>
        <ul>
            {SpaceNews.map((news) => (
                <List key={news.name} {...news} onClick={() => setselectedItem(news)}/>
            ))}
        </ul>
        </section>
    )
}