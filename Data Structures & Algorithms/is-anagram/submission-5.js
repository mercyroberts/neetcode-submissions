class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    // isAnagram(s, t) {
    //     if (s.length !== t.length){
    //         return false;
    //     }
    //     let sortedS = s.split("").sort().join();
    //     let sortedT = t.split("").sort().join();

    //     return sortedS == sortedT;
    // }

    // isAnagram(s, t){
    //     if (s.length !== t.length ) return false;

    //     let map = {};
    //     for (let i =0; i < s.length; i++){
    //         let letterOfS = s[i];
    //         if(!map[letterOfS]){
    //             map[letterOfS] = 1;
    //         } else {
    //         map[letterOfS]++;
    //         }
    //     }

    //     for (let i =0; i < t.length; i++){
    //         let letterOfT = t[i]
    //         if(map[letterOfT] === undefined){
    //             return false
    //         }
    //         if(map[letterOfT] < 1 ) {
    //             return false
    //         }
    //         map[letterOfT]--
    //     }
    //     return true;
    // }

    // isAnagram(s, t){
    //     if (s.length !== t.length ) return false;

    //     let map = {};
    //     for (let i =0; i < s.length; i++){
    //         let letterOfS = s[i];
    //         map[letterOfS] = (map[letterOfS] || 0) + 1;
    //     }

    //     for (let i =0; i < t.length; i++){
    //         let letterOfT = t[i]
    //         if(!map[letterOfT]) return false
    //         map[letterOfT]--
    //     }
    //     return true;
    // }

//     isAnagram(s,t){

// // Running this to check for length match, if they are anagrams they should be similar in length
//         if (s.length !== t.length){
//             return false
//         }
//         // I will be using a map to hold the value of s and then comapring it to t
//         let map = {}
//         // Going through s string one by one
//         for(let i = 0; i < s.length; i++){
//             //look at the map if it has the current letter
//             let currentLetter = s[i];
//             if (!map[currentLetter]){
//                 //if the current letter is not in the map enter here 
//                 // set the counter of that letter to 1 cause the map doesn't have it
//                 map[currentLetter] = 1;
//             } else {
//                 // if it is already there, increase it 
//                 map[currentLetter]++
//             }
//         }

//         // Now for t string, compare each letter in t to the letters of s in the map and decrement the number of the letter each time you see it
//         for(let i = 0; i < t.length; i++){
//             let currentLetter = t[i];
//             if(map[currentLetter]){
//                 map[currentLetter] --
//             } else if (map[currentLetter] < 1){
//                 return false
//             } else {
//                 return false
//             }
//         }
//         return true
//     }


    // isAnagram(s,t){
    //     if(s.length !== t.length) return false;

    //     let map = {}
    //     for(let i =0; i < s.length; i++){
    //         if(!map[s[i]]){
    //             map[s[i]] = 1
    //         } else map[s[i]]++;  
    //     }

    //     for(let j = 0; j < t.length; j++){
    //         if(map[t[j]]){
    //             map[t[j]]--
    //         }else if(map[t[j]] < 1) return false
    //         else return false
    //     }
    //     return true;
    // }

    isAnagram( s, t){
        if (s.length !== t.length) return false

        let map = {};
        for(let i = 0; i < s.length; i++){
            let letterOfS = s[i];
            if(!map[letterOfS]){
                map[letterOfS] = 1;
            } else
            map[letterOfS]++
        }

        for(let j = 0; j < t.length; j++){
            let letterOfT = t[j];
            if(map[letterOfT]){
                map[letterOfT] --
            } else if(map[letterOfT] < 1) return false
            else return false
        }
        return true
    }
}
