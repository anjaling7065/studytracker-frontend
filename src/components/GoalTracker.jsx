export default function GoalTracker({hours}) {

  const goal = 8;

  const percent = Math.min((hours / goal) * 100, 100);

  return (

    <div style={styles.container}>

      <h3>🎯 Daily Goal Progress</h3>

      <div style={styles.bar}>

        <div
          style={{
            ...styles.progress,
            width: percent + "%"
          }}
        ></div>

      </div>

      <p>{hours} / {goal} Hours</p>

    </div>

  );

}

const styles = {

container:{
background:"white",
padding:"20px",
borderRadius:"10px",
marginTop:"20px",
boxShadow:"0 5px 15px rgba(0,0,0,0.1)"
},

bar:{
height:"12px",
background:"#e5e7eb",
borderRadius:"10px",
overflow:"hidden",
marginTop:"10px"
},

progress:{
height:"12px",
background:"#22c55e"
}

};