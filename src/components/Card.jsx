import '../styles/Card.css';

function Card({ id, image, onClick }) {
  const displayImage = image.replace('600x400', '280x500'); 
  return (
      <>
      <div className="cartridge" onClick={onClick}>
        <div className="leftSide"></div>
        <div className="stripeLayer">
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            <div className='base'><div className='dark'></div></div>
            </div>
            <div className="rightSide">
              <div className="gameImage">
                <img src={displayImage} alt="game" />
                </div>
        <div className='gameName'></div><div className='insertTriangle'></div></div>
       </div>
      </>
    ) 
   
  }
  
  export default Card