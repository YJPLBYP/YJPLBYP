---
title: "逆向工程：Anti-Debug 技術與繞過方法"
date: "2025-05-10"
tags: ["reverse-engineering", "ctf", "malware-analysis"]
description: "分析常見的 Anti-Debug 技術，包括 ptrace 檢測、時序攻擊、以及如何使用 Frida 動態繞過這些保護。"
---

# 逆向工程：Anti-Debug 技術與繞過方法

在逆向工程和惡意軟體分析中，Anti-Debug 技術是一個重要的研究領域。本文將介紹常見的 Anti-Debug 手法，並提供實際的繞過方案。

## 為什麼需要 Anti-Debug？

軟體開發者（或惡意程式作者）使用 Anti-Debug 技術的目的：

1. **保護智慧財產**：防止逆向工程
2. **阻礙分析**：讓惡意程式難以被分析
3. **CTF 題目設計**：增加解題難度

## 常見 Anti-Debug 技術

### 1. ptrace 自偵測（Linux）

```c
#include <sys/ptrace.h>

int is_debugged() {
    if (ptrace(PTRACE_TRACEME, 0, NULL, NULL) == -1) {
        return 1;  // 已被 debugger 附加
    }
    return 0;
}
```

**原理**：一個進程只能被一個 debugger 追蹤。如果程式自己呼叫 `PTRACE_TRACEME` 失敗，表示已有 debugger 在追蹤它。

**繞過方式**：

```python
# 使用 Frida hook ptrace
import frida

script = """
Interceptor.attach(Module.findExportByName(null, 'ptrace'), {
    onEnter: function(args) {
        // PTRACE_TRACEME = 0
        if (args[0].toInt32() === 0) {
            this.is_traceme = true;
        }
    },
    onLeave: function(retval) {
        if (this.is_traceme) {
            retval.replace(0);  // 偽裝成成功
        }
    }
});
"""
```

### 2. /proc/self/status 檢測

```c
#include <stdio.h>
#include <string.h>

int check_tracerpid() {
    FILE *f = fopen("/proc/self/status", "r");
    char line[256];
    
    while (fgets(line, sizeof(line), f)) {
        if (strncmp(line, "TracerPid:", 10) == 0) {
            int pid = atoi(line + 10);
            fclose(f);
            return pid != 0;  // 非零表示被追蹤
        }
    }
    fclose(f);
    return 0;
}
```

### 3. 時序攻擊（Timing Attack）

```c
#include <time.h>

int timing_check() {
    struct timespec start, end;
    clock_gettime(CLOCK_MONOTONIC, &start);
    
    // 執行一些操作
    volatile int x = 0;
    for (int i = 0; i < 1000; i++) x += i;
    
    clock_gettime(CLOCK_MONOTONIC, &end);
    
    long elapsed = (end.tv_sec - start.tv_sec) * 1000000000L 
                   + (end.tv_nsec - start.tv_nsec);
    
    // 如果執行時間異常長，可能在被 debugger 單步執行
    return elapsed > 1000000;  // 1ms
}
```

### 4. INT3 陷阱

```c
void int3_check() {
    // 在程式碼中插入 INT3 指令
    // 正常執行時，signal handler 會處理它
    // 在 debugger 下，debugger 會捕獲這個斷點
    __asm__("int3");
}
```

## 使用 GDB 繞過

```bash
# 方法一：修改 ptrace 返回值
(gdb) catch syscall ptrace
(gdb) commands
> set $rax = 0
> continue
> end

# 方法二：直接 patch 二進位
# 找到 anti-debug 檢查的跳轉指令
(gdb) disas is_debugged
# 將 je 改為 jne，或直接 NOP 掉檢查
(gdb) set *(char*)0x401234 = 0x90  # NOP
```

## Frida 動態分析框架

Frida 是一個強大的動態插樁框架，特別適合繞過 Anti-Debug：

```javascript
// frida_bypass.js
'use strict';

// Hook open 系統呼叫，偽造 /proc/self/status
Interceptor.attach(Module.findExportByName(null, 'fopen'), {
    onEnter: function(args) {
        const path = args[0].readUtf8String();
        if (path && path.includes('/proc/self/status')) {
            this.is_status = true;
        }
    }
});

// Hook fgets，修改 TracerPid 行
Interceptor.attach(Module.findExportByName(null, 'fgets'), {
    onLeave: function(retval) {
        if (retval.isNull()) return;
        const line = retval.readUtf8String();
        if (line && line.startsWith('TracerPid:')) {
            retval.writeUtf8String('TracerPid:\t0\n');
        }
    }
});
```

執行方式：

```bash
frida -l frida_bypass.js ./target_binary
```

## 靜態分析工具

| 工具 | 用途 |
|------|------|
| Ghidra | 反組譯、反編譯 |
| IDA Pro | 業界標準逆向工具 |
| Binary Ninja | 現代化 UI，支援插件 |
| radare2 | 命令列逆向框架 |
| angr | 符號執行引擎 |

## 實戰 CTF 案例

在 CTF 中遇到 Anti-Debug 題目的通用流程：

```bash
# 1. 靜態分析，找出 anti-debug 函數
strings ./challenge | grep -E "ptrace|TracerPid|debugger"
objdump -d ./challenge | grep -A5 "ptrace"

# 2. 動態分析
strace ./challenge 2>&1 | grep ptrace

# 3. 使用 ltrace 追蹤庫函數呼叫
ltrace ./challenge

# 4. 使用 Frida 繞過
frida-trace -i "ptrace" ./challenge
```

## 結語

Anti-Debug 技術是攻防兩端都需要深入理解的領域。作為安全研究人員，掌握這些技術能幫助你更有效地分析惡意軟體和解決 CTF 題目。

下一篇文章將介紹 Format String 漏洞的利用技術。

---

*本文所有技術僅用於教育目的與合法的 CTF 競賽。*
