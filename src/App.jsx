import {useState, useEffect} from "react"

const App = () => {
  const [allWorkouts, setAllWorkouts] = useState( () => {
    const stored = localStorage.getItem( "myworkouts" );
    return stored ? JSON.parse( stored ) : [];
  } );
  const [name, setName] = useState( "" );
  const [quantity, setQuantity] = useState( "" );
  const [time, setTime] = useState( "" );

  useEffect( () => {
    localStorage.setItem( "myworkouts", JSON.stringify(allWorkouts) );
  }, [allWorkouts]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAllWorkouts(prev =>
        prev.map(workout => {
          if (!workout.isRunning) return workout;

          if (workout.time <= 1) {
            return { ...workout, time: 0, isRunning: false };
          }

          return { ...workout, time: workout.time - 1 };
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);


  const handleAddBtnClick = () => {
    if( !name || !quantity ) return;
    if( Number(quantity) <= 0 || Number.isNaN( Number(quantity) ) ) return;
    if( Number.isNaN(Number(time)) || Number(time) <= 0 ) return;

    setAllWorkouts( (prev, index) => {
      return [...prev, { name: name.trim(), quantity: Number(quantity), time: Number(time), isRunning: Number(time) > 0 ? true : false}];
    });
    setName( "" );
    setQuantity( "" );
    setTime( "" );
  };

  const handleDeleteBtn = () => {
    localStorage.removeItem( "myworkouts" );
    setAllWorkouts( [] );
  };

  return (
    <>
      <div className="all-workouts">
        <div className="workout-header">
          <span className="name">NAME: </span>
          <span className="quantity">QUANTITY</span>
          <span className="time">TIMER</span>
        </div>
        {allWorkouts.map(workout => (
          <div className="workout">
            <span className="name">{workout.name}: </span>
            <span className="quantity">{workout.quantity}</span>
            <span className="time">{workout.time}</span>
          </div>
        ))}
      </div>
      <div className="add-section">
        <input type="text" value={name} onChange={ e => setName( e.target.value ) } placeholder="Workout Name" />
        <input type="text" value={quantity} onChange={ e => setQuantity( e.target.value ) } placeholder="Quantity"/>
        <input type="text" value={time} onChange={ e => setTime( e.target.value ) } placeholder="Rest-time" />
        <button className="add-btn" onClick={handleAddBtnClick}>Add</button>
      </div>
      <div className="delete-section">
        <button className="delete-btn" onClick={handleDeleteBtn}>DELETE</button>
      </div>
    </>
  );
}

export default App;