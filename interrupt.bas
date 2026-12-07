$regfile="8535def.dat"
$crystal=3686400
config portc=output
config portb=output
config portd.4=output
config portd.5=output
config portd.6=output
config portd.7=output
enable interrupts
config int1=falling
config int0=falling
enable int0
enable int1
on int0 a0
on int1 a1
portb=255
portd=255
declare sub a0
declare sub a1
main:
do
reset portd.4
waitms 5
set portd.4
reset portd.5
waitms 5
set portd.5
reset portd.6
waitms 5
set portd.6
reset portd.7
waitms 5
set portd.7
loop
end
a1:
reset portb.4
if portd.4=0 then portc=&b11000000
if portd.5=0 then portc=&b11111001
if portd.6=0 then portc=&b10100100
if portd.7=0 then portc=&b10110000
return
a0:
reset portb.4
if portd.4=0 then portc=&b10011001
if portd.5=0 then portc=&b10010010
if portd.6=0 then portc=&b10000010
if portd.7=0 then portc=&b11111000
return
