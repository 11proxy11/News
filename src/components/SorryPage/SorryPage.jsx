import './SorryPage.css'
import Sorry from '../mass/img/So.png'
export default function SorryPage(){
    return(
        <section>
        <img src={Sorry} alt='sorry' className='sorr'></img>
        <h2>Unfortunately this page is not ready.</h2>
        </section>
    )
}