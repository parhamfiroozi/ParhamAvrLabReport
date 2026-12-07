$regfile = "8535def.dat"
$crystal =3686500
Config PortB = Output
green1 alias portb.0
yellow1 alias portb.1
red1 alias portb.2
green2 alias portb.4
yellow2 alias portb.5
red2 alias portb.6
portb=&b11111111
main:
do
reset green1
reset red2
wait 10
set green1
waitms 500
reset green1
waitms 500
set green1
waitms 500
reset green1
waitms 500
set green1
reset yellow1
wait 3
set yellow1
set red2
reset red1
reset green2
wait 10
set green2
waitms 500
reset green2
waitms 500
set green2
waitms 500
reset green2
waitms 500
set green2
reset yellow2
wait 3
set yellow2
set red1
loop
end
