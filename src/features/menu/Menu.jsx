import { useLoaderData } from "react-router-dom";
import { getMenu } from "../../services/apiRestaurant";
import MenuItem from "./MenuItem";

function Menu() {
  const menu = useLoaderData();
  // const menu = "http://localhost:8000/data";

  return (
    <ul className="divide-y divide-stone-200 px-2">
      {menu.data.map((pizza) => (
        <MenuItem pizza={pizza} key={pizza.id} />
      ))}
    </ul>
  );
}

export async function loader() {
  const menu = await getMenu();
  return menu;
}

export default Menu;

/*
function Menu() {
  const menu = useLoaderData();
  return (
    <ul>
      {Array.isArray(menu)
        ? menu.map((pizza) => <MenuItem pizza={pizza} key={pizza.id} />)
        : null}
        </ul>
  );
}
  */

// Code interpretation for {menu.map()...}
/*
        Each item of the array is a pizza, and for each pizza - we render the MenuItem(Component), after which we pass in the current pizza(as a prop), and lastly we set the key which is mandatory.
        */
