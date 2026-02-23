import List from "../List/List";
import { mass } from "../mass/data";
import './PoliticsPage.css'

export default function PoliticsPage({setselectedItem}){
    const politicsNews = mass.filter((item) => item.category === 'politics')
    return(
        <section>
        <h2>Politics</h2>
        <ul>
            {politicsNews.map((news) => (
                <List key={news.name} {...news} onClick={() => setselectedItem(news)}/>
            ))}
        </ul>
        </section>
    )
}