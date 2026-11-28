Option Explicit
Dim shell, cmdPath
Set shell = CreateObject("WScript.Shell")
cmdPath = """D:\study\career-ops\local\fb-groups\start-fb-radar.cmd"""
shell.Run cmdPath, 0, False
