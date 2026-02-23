import './List.css'
import TimeAgo from '../time/getTime.jsx';

export default function List({ name, info, img, date, onClick, post, isSearching }) {
  if(post && !isSearching) return null;


  return (
    <li onClick={onClick} className='news-li'>
      <section>
        
        <strong>{name}</strong><br></br>
        {info}<br></br>
        <div className='time'>
        <TimeAgo date={date}/>
        </div>
      </section>
      <img src={img} alt={name} />
    </li>
  );
}


