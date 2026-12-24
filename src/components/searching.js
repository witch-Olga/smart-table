import {rules, createComparison} from "../lib/compare.js";


export function initSearching(searchField) {
    // @todo: #5.1 — настроить компаратор
пше    
    const searchRule = rules.searchMultipleFields (searchField.name, ['date', 'customer', 'seller'], false);
    const compare = createComparison(['skipEmptyTargetValues'], [searchRule]); 

    return (data, state, action) => {
        // @todo: #5.2 — применить компаратор
        return data.filter(item => compare(item, state));
    }
}