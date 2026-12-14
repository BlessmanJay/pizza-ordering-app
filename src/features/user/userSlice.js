import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAddress } from "../../services/apiGeocoding";

function getPosition() {
  const positionData = new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
  return positionData;
}
// console.log(getPosition());

export const fetchAddress = createAsyncThunk(
  "user/fetchAddress",
  async function () {
    // 1) We get the user's geolocation position
    const positionObj = await getPosition();
    const position = {
      latitude: positionObj.coords.latitude,
      longitude: positionObj.coords.longitude,
    };
    // features[0].properties.address_line1, address_line2 ***, postcode

    // 2) Then we use a reverse geocoding API to get a description of the user's address, so we can display it in the order form, so that the user can correct it if it's wrong.
    const addressObj = await getAddress(position);
    console.log(addressObj);
    const address = `${addressObj?.features[0]?.properties?.city}, ${addressObj?.features[0]?.properties?.state}, ${addressObj?.features[0]?.properties?.country}`;
    // const address = `${addressObj?.city}, ${addressObj?.principalSubdivision}, ${addressObj?.countryName}`;

    // 3) Then we return an object with the data that we are interested in

    //This returned data below will then become the Payload for the  FULFILLED state.
    return { position, address };
  },
);

const initialState = {
  username: "",
  status: "idle",
  position: {},
  address: "",
  error: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateName(state, action) {
      state.username = action.payload;
    },
  },
  extraReducers: (builder) =>
    builder
      .addCase(fetchAddress.pending, (state, _action) => {
        state.status = "loading";
      })
      .addCase(fetchAddress.fulfilled, (state, action) => {
        state.position = action.payload.position;
        state.address = action.payload.address;
        state.status = "idle";
      })
      .addCase(fetchAddress.rejected, (state, _action) => {
        state.status = "error";
        state.error =
          "There was a problem getting your address. Make sure to fill this field!";
      }),
});

export const { updateName } = userSlice.actions;

export default userSlice.reducer;
