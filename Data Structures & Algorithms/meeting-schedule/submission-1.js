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
     * @returns {boolean}
     */
    canAttendMeetings(intervals) {
      
      let sorted = intervals.sort((a,b)=>a.start-b.start)
      
      for(let i=0;i<sorted.length-1;i++){
          let current = sorted[i]
          let next = sorted[i+1]
          if(current.end>next.start){
            return false
          }
      }
      return true

    }
}
