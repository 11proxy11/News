import { Link } from "react-router-dom"
import Button from "../Button/Button"
import './TabsSections.css'
import { useState } from "react"

export default function TabsSections({active, onChange, value, setValue}){



 return (
     <section>
    <section className="tabsect">
        <Button isActiv={active === 'main'} onClick={() => onChange('main')}>Home</Button>
        <Button isActiv={active === 'feedback'} onClick={() => onChange('feedback')}>Contact us</Button>
        <Button isActiv={active === 'Putin'} onClick={() => onChange('Putin')}>Putin</Button>
        </section>
        <div className="links">
        <Link to='/politics'>Politics</Link>
        <Link to='/space'>Space</Link>
        <Link to='/tech'>Tech</Link>
        <Link to='/sorrypage'>Research</Link>
        <form className="serchform">  
            <input type="text"
            className="inputText"
            placeholder="I'm interested"
            value={value}
            onChange={(event) => {
                setValue(event.target.value)
            }}
            ></input>
        </form>
        </div>
       </section>
 )

}