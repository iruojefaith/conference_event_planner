import { createSlice } from "@reduxjs/toolkit";

export const avSlice = createSlice({
  name: "av",
  initialState: [
    {
      img: "https://upload.wikimedia.org/wikipedia/commons/6/6b/BenQ_DLP_projector_MP515_20101213.jpg",
      name: "Projectors",
      cost: 200,
      quantity: 0,
    },
    {
      img: "https://images.unsplash.com/photo-1570676771716-a059813514b8?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      name: "Speaker",
      cost: 35,
      quantity: 0,
    },
    {
      img: "https://images.unsplash.com/photo-1635520356736-90cb46f73413?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      name: "Microphones",
      cost: 45,
      quantity: 0,
    },
    {
      img: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Whiteboard_%2828691759174%29.jpg",
      name: "Whiteboards",
      cost: 80,
      quantity: 0,
    },
    {
      img: "https://images.unsplash.com/photo-1570748092620-eb7474d91238?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      name: "Signage",
      cost: 80,
      quantity: 0,
    },
  ],
  reducers: {
    incrementAvQuantity: (state, action) => {
      const item = state[action.payload];
      if (item) {
        item.quantity++;
      }
    },
    decrementAvQuantity: (state, action) => {
      const item = state[action.payload];
      if (item && item.quantity > 0) {
        item.quantity--;
      }
    },
  },
});

export const { incrementAvQuantity, decrementAvQuantity } = avSlice.actions;
export default avSlice.reducer;