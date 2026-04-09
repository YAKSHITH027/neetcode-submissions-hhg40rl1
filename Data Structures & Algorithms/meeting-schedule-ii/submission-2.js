/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {number}
     */
    minMeetingRooms(intervals) {
     
     if(intervals.length===0) return 0
     let minRoom = 1
     let start = intervals.map((item)=>item.start).sort((a,b)=>a-b)
     let end = intervals.map((item)=>item.end).sort((a,b)=>a-b)

     let endIndex = 0
    
     for(let i=1;i<intervals.length;i++){
        
        if(start[i]<end[endIndex]){
            minRoom++
        }else{
            endIndex++
        }

     }
     return minRoom

    }
}
