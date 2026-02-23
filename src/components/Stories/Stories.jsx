import './Stories.css'
import TOP from '../mass/img/TOP.png'
import { mass } from '../mass/data'
import TimeAgo from '../time/getTime'
import { data } from 'react-router-dom'

export default function({date}){
    const story = mass.find(item => item.post)

    return(
        <section>
        <section className='stor'>
            <h4>Interesting stories</h4>
            <img src={TOP} alt='Top-secret'></img>
            {story && <h3>{story.name}</h3>}
            <div className='time'>
            <TimeAgo date={story.date}/>
            </div>
        </section>
         <div className='text_stor'>
                <p>FBI accidentally mixes up foreign spy file with instructions on growing avocados on windowsill, now has to keep tabs on suspicious Texas cactus</p>
                <p>CIA covert operation 'Project Salmon in a Tie' goes awry when fish dressed as diplomat tries to get through Atlanta airport screening</p>
                <p>NSA agent fired for bugging his toaster and accidentally intercepting neighbor's fridge's microwave plot</p>
                <p>Pentagon allocates $1 billion to develop invisible umbrella, but tests fail when it gets lost before it rains</p>
            </div>
            </section>
    )
}