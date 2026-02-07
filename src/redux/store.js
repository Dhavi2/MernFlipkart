   import {createStore,applyMiddleware,combineReducers} from 'redux';
import {thunk} from 'redux-thunk';
import {composeWithDevTools} from 'redux-devtools-extension';
import {getProductsReducer} from './reducers/productReducer';
const reducer = combineReducers({
    getFlipkartProducts:getProductsReducer,
});
const middleware = [thunk];
 const store = createStore(
    reducer,
    composeWithDevTools(applyMiddleware(...middleware))
)
console.log("Initial Redux Store State:", store.getState());
export default store; 