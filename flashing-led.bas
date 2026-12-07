$regfile = "8535def.dat"
$crystal = 3686500

Portb = &B11111111
Config Portb = Output

Do
   Portb = &B00000000
   Wait 1
   Portb = &B11111111
   Wait 1
Loop
End
