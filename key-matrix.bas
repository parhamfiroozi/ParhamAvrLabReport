$regfile="8535def.dat"
$crystal=3686500
config portc=output
config portb=output
config kbd=portd,debounce=30,delay=100
dim a as byte
portb=255
main:
a=getkbd()
if a<16 then
a=lookup(a,7seg)
portc=a
reset portb.4
end if
goto main
end
7seg:
data &b11000110,&b10100001,&b10000110,&b10001110,&b10000000,&b10010000,
&b10001000,&b10000011,&b10011001,&b10010010,&b10000010,&b11111000,
&b11000000,&b11111001,&b10100100,&b10110000
