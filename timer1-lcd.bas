$regfile = "8535def.dat"
$crystal = 3686400

Config Lcdpin = Pin , Db4 = Portc.2 , Db5 = Portc.3 , Db6 = Portc.4 , Db7 = Portc.5 , E = Portc.1 , Rs = Portc.0
Config Lcd = 16 * 2

Dim Elapsed_seconds As Long
Dim Sample_seconds As Long
Dim Shown_seconds As Long
Dim Second_text As String * 12

Config Timer1 = Timer , Prescale = 64 , Clear Timer = 1
Stop Timer1
On Compare1a Timer_tick
Compare1a = 57599
Timer1 = 0

Elapsed_seconds = 0
Shown_seconds = 0
Cursor Off
Cls
Lcd "Seconds=0"

Enable Compare1a
Enable Interrupts
Start Timer1

Do
   Disable Interrupts
   Sample_seconds = Elapsed_seconds
   Enable Interrupts
   If Sample_seconds <> Shown_seconds Then
      Shown_seconds = Sample_seconds
      Second_text = Str(sample_seconds)
      Second_text = Trim(second_text)
      If Sample_seconds = 0 Then Cls
      Locate 1 , 1
      Lcd "Seconds=" ; Second_text
   End If
Loop
End

Timer_tick:
Incr Elapsed_seconds
If Elapsed_seconds = 100000000 Then Elapsed_seconds = 0
Return
