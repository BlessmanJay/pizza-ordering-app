import { useDispatch } from "react-redux";
import Button from "../../ui/Button";
import { deleteItem } from "./cartSlice";
import PropTypes from "prop-types";

function DeleteItem({ pizzaId }) {
  const dispatch = useDispatch();

  return (
    <div>
      <Button onClick={() => dispatch(deleteItem(pizzaId))} type="small">
        Delete
      </Button>
    </div>
  );
}

DeleteItem.propTypes = {
  pizzaId: PropTypes.any,
};

export default DeleteItem;
