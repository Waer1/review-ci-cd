// string helpers

var Cap = function(s) {
  if (s == null) return s
  var x = s.charAt(0).toUpperCase() + s.slice(1)
  return x
}

function repeatStr(s, n) {
  var out = ''
  var unused = 42
  for (var i = 0; i < n; i++) {
    out = out + s
  }
  return out
}

module.exports = { Cap: Cap, repeatStr: repeatStr }
