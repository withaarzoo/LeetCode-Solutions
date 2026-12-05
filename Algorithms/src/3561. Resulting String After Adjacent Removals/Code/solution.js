/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    let st = [];
    for (let c of s) {
        if (st.length > 0) {
            let t = st[st.length - 1];
            let d = Math.abs(t.charCodeAt(0) - c.charCodeAt(0));
            if (d === 1 || d === 25) {
                st.pop();
                continue;
            }
        }
        st.push(c);
    }
    return st.join('');
};