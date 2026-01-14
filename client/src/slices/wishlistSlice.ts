import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface WishlistItem {
    _id: string;
    name: string;
    image: string;
    price: number;
    rating: number;
    numReviews: number;
}

interface WishlistState {
    wishlistItems: WishlistItem[];
}

const initialState: WishlistState = {
    wishlistItems: localStorage.getItem('wishlistItems')
        ? JSON.parse(localStorage.getItem('wishlistItems')!)
        : [],
};

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState,
    reducers: {
        toggleWishlist: (state, action: PayloadAction<WishlistItem>) => {
            const item = action.payload;
            const existItem = state.wishlistItems.find((x) => x._id === item._id);

            if (existItem) {
                // Remove if exists
                state.wishlistItems = state.wishlistItems.filter((x) => x._id !== item._id);
            } else {
                // Add if new
                state.wishlistItems = [...state.wishlistItems, item];
            }

            localStorage.setItem('wishlistItems', JSON.stringify(state.wishlistItems));
        },
        clearWishlist: (state) => {
            state.wishlistItems = [];
            localStorage.setItem('wishlistItems', JSON.stringify(state.wishlistItems));
        },
    },
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;

export default wishlistSlice.reducer;
