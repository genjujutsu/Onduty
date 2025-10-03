import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
	//   bg:{
	// 		flex: 1,
	// 		backgroundColor: "#000000",
	//   },

	box:{
			flex: 1,
			paddingHorizontal: 20,
			backgroundColor: "#131212ff",
	},
  container: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#ffffff",
  },
	daysContainer: {
	flexDirection:'row',justifyContent:'space-between',padding:10,margin:10,
	fontSize:45,
	fontWeight:'bold',
	},
	card1:{
	flexDirection:'row',justifyContent:'space-between',
    backgroundColor: "#fff",
	borderRadius: 24,
	padding: 18,
	marginTop:5,
	marginBottom: 10,
	height:80,
	elevation: 3,
	},

	t1:{
		fontSize: 18,
		fontWeight: "bold",
		// color: "#333",
		marginRight: 40,
		justifyContent: "center",
		alignContent:"center"
	},
	t2:{
		fontSize: 18,
		marginRight: 40,
		justifyContent: "center",
		alignContent:"center"
	},
	
	// box1
	p1:{
			color: "white",
			fontWeight: "bold",
			fontSize: 18,
	},
	cd1:{
			backgroundColor: "red",
		padding: 0,
		alignItems: "center",
		justifyContent: "center",
		borderRadius: 6,
		height:30,
		width:100,
	   
	
	},
	

	// box2
	i2:{
       			color: "white",
				fontWeight: "bold",
		fontSize: 18,
		
	},
	cd2:{
		backgroundColor: "orange",
		alignItems: "center",
		justifyContent: "center",
		borderRadius: 6,
		height:30,
		width:100,
	    marginTop:5,
	},


// box3
	cd3:{
		backgroundColor: "green",
		padding: 0,
		alignItems: "center",
		justifyContent: "center",
		borderRadius: 6,
		height:30,
		width:100,
	    marginTop:5,
	},
	c3:{
		color: "white",
		fontWeight: "bold",
		fontSize: 18,
	
	},
	
	add:{
		flex:1,
		justifyContent:'flex-end',
		alignItems:'flex-end',	
	},

    //  Tasksnotes

      
});

export default styles;