import UserTravelCard from "./components/UserTravelCard";

const App = () => {
  return (
    <div>
      <UserTravelCard
        name="Tim Smithon"
        location="Windhoek, NAM"
        tripsCount={5}
        nextTripDate="2025-11-01"
        travelPoints={55}
      />
      <UserTravelCard
        name="Isaks Mike"
        location="CapeTown, RSA"
        tripsCount={7}
        nextTripDate="2025-12-01"
        travelPoints={5}
      />
    </div>
  );
};

export default App;
