import {
  opTypeSet,
  errorTypePositiveInfinity,
  errorTypeNegativeInfinity,
  errorTypeNotANumber,
  saveAnswer,
  saveMemory,
  saveMemoryRecalled
} from '../store/calc'

export default class CalcService {
  constructor (store) {
    this.store = store
  }

  setDispError (type) {}
  setDispResult (value) {}
  setDispEntry (entry) {}
  clearDispLog () {}
  setDispLog (value, opType) {}
  addDispLog (value) {}
  setDispAnswer (value) {}
  setDispMemory (value) {}
  memoryRecalled (flag) {}
  entryChanged (flag) {}
  errorChanged (flag) {}

  init () {
    this.setEntry(this.store.getters['calc/answer']) // 計算結果をセット
    this.updateEntryStr(true)
    this.store.commit('calc/SET_OP_FLAG', true) // 次に数値入力ボタンが押された場合にprocOpが発動するように
    this.store.commit('calc/SET_OP_TYPE', opTypeSet)
    this.store.commit('calc/SET_NEXT_OP_TYPE', opTypeSet)
    this.store.commit('calc/SET_ERROR_FLAG', false)

    this.clearDispLog() // 最初に実行する
    this.setDispEntry(this.store.getters['calc/entryStr'])
    this.setDispAnswer(this.store.getters['calc/answer'])
    this.setDispMemory(this.store.getters['calc/memory'])
    this.memoryRecalled(this.store.getters['calc/memoryRecalled'])
    this.entryChanged(this.store.getters['calc/entryFlag'])
    this.errorChanged(this.store.getters['calc/errorFlag'])
  }

  // 浮動小数点数表記文字列の最適化
  valueToString (value, prec) {
    let str1 = value.toPrecision(prec)
    let str2 = ''
    const top = str1.indexOf('e')
    if (top >= 0) {
      str2 = str1.substring(top, str1.length)
      str1 = str1.substring(0, top)
    }
    const min = str1.indexOf('.')
    if (min >= 0) {
      let len = str1.length
      while (len > min) {
        const tmp = str1.substring(len - 1, len)
        if (tmp !== '0' && tmp !== '.') {
          break
        }
        len--
      }
      str1 = str1.substring(0, len)
    }
    return str1 + str2
  }

  // 桁区切り
  sepString (str, sep) {
    try {
      const tmp = Number(str)
      if (!Number.isFinite(tmp) || Number.isNaN(tmp)) {
        return str
      }
    } catch (e) {
      return str
    }

    let src = ''
    let dst = ''
    let top
    let end
    let _float
    let _break
    let len

    src = str
    dst = ''
    top = 0
    while (true) {
      _float = false

      // 先頭を求める
      _break = false
      for (; top < src.length; top++) {
        switch (src.substring(top, top + 1)) {
          case '+':
          case '-':
          case '.':
          case 'e':
          case 'E':
            if (src.substring(top, top + 1) === '.') {
              _float = true
            }
            dst += src.substring(top, top + 1)
            break
          default:
            _break = true
            break
        }
        if (_break) {
          break
        }
      }
      if (top >= src.length) {
        break
      }

      // 末尾を求める
      _break = false
      for (end = top + 1; end < src.length; end++) {
        switch (src.substring(end, end + 1)) {
          case '+':
          case '-':
          case '.':
          case 'e':
          case 'E':
            _break = true
            break
        }
        if (_break) {
          break
        }
      }

      for (len = end - top; len > 0; len--) {
        dst += src.substring(top, top + 1)
        top++
        if (!_float && (len !== 1) && ((len % 3) === 1)) {
          dst += sep
        }
      }
    }

    return dst
  }

  // 入力値
  updateEntryStr (testFlag) {
    if (!this.store.getters['calc/entryFlag']) {
      this.store.commit('calc/SET_ENTRY_STR', this.valueToString(this.store.getters['calc/entry'], 15))
      if (!testFlag) {
        this.store.commit('calc/SET_ENTRY_FLAG', true)
        this.entryChanged(this.store.getters['calc/entryFlag'])
      }
    }
  }

  setEntry (value) {
    this.store.commit('calc/SET_ENTRY', value)
    this.store.commit('calc/SET_ENTRY_FLAG', false)
    this.entryChanged(this.store.getters['calc/entryFlag'])

    if (value === Number.POSITIVE_INFINITY || value === Number.NEGATIVE_INFINITY) {
      this.store.commit('calc/SET_ERROR_FLAG', true)
      this.store.commit('calc/SET_ERROR_TYPE', value === Number.NEGATIVE_INFINITY ? errorTypeNegativeInfinity : errorTypePositiveInfinity)
      this.errorChanged(this.store.getters['calc/errorFlag'])
    } else if (Number.isNaN(value)) {
      this.store.commit('calc/SET_ERROR_FLAG', true)
      this.store.commit('calc/SET_ERROR_TYPE', errorTypeNotANumber)
      this.errorChanged(this.store.getters['calc/errorFlag'])
    }
  }

  getEntry () {
    return this.store.getters['calc/entryFlag'] ? Number(this.store.getters['calc/entryStr']) : this.store.getters['calc/entry']
  }

  // メモリーの操作
  setMemoryRecalled (recalled) {
    this.store.commit('calc/SET_MEMORY_RECALLED', recalled)
    this.memoryRecalled(recalled)
  }

  addMemory () {
    const newMemory = this.store.getters['calc/memory'] + this.store.getters['calc/answer']
    this.store.commit('calc/SET_MEMORY', newMemory)
    this.setMemoryRecalled(false)
    this.store.dispatch('calc/save', saveMemory | saveMemoryRecalled)
    this.setDispMemory(this.store.getters['calc/memory'])
  }

  subMemory () {
    const newMemory = this.store.getters['calc/memory'] - this.store.getters['calc/answer']
    this.store.commit('calc/SET_MEMORY', newMemory)
    this.setMemoryRecalled(false)
    this.store.dispatch('calc/save', saveMemory | saveMemoryRecalled)
    this.setDispMemory(this.store.getters['calc/memory'])
  }

  recallMemory () {
    if (this.store.getters['calc/opType'] === opTypeSet) {
      this.clearDispLog()
    }

    this.setEntry(this.store.getters['calc/memory'])
    this.updateEntryStr(true)
    this.setDispStr(false)

    this.setMemoryRecalled(true)
    this.store.dispatch('calc/save', saveMemoryRecalled)
  }

  clearMemory () {
    this.store.commit('calc/SET_MEMORY', 0.0)
    this.setMemoryRecalled(false)
    this.store.dispatch('calc/save', saveMemory | saveMemoryRecalled)
    this.setDispMemory(this.store.getters['calc/memory'])
  }

  // 入力値の操作
  clearEntry (allFlag) {
    this.setEntry(0.0)
    this.store.commit('calc/SET_ENTRY_STR', '0')
    this.store.commit('calc/SET_OP_FLAG', false)
    this.store.commit('calc/SET_ERROR_FLAG', false)
    this.errorChanged(this.store.getters['calc/errorFlag'])

    this.setMemoryRecalled(false)

    if (this.store.getters['calc/opType'] === opTypeSet || allFlag) {
      this.store.commit('calc/SET_ANSWER', 0.0)
      this.store.dispatch('calc/save', saveMemoryRecalled | saveAnswer)
      this.setDispAnswer(this.store.getters['calc/answer'])
      this.store.commit('calc/SET_OP_TYPE', opTypeSet)
      this.clearDispLog()
    } else {
      this.store.dispatch('calc/save', saveMemoryRecalled)
    }
    this.setDispStr(false)
  }

  clearAndSetEntry (value) {
    if (this.store.getters['calc/opType'] === opTypeSet) {
      this.clearDispLog()
    }

    this.setEntry(value)
    this.updateEntryStr(true)
    this.setDispStr(false)

    this.setMemoryRecalled(false)
    this.store.dispatch('calc/save', saveMemoryRecalled)
  }

  setDispStr (opFlag) {
    if (this.store.getters['calc/errorFlag']) {
      this.setDispError(this.store.getters['calc/errorType'])
    } else if (opFlag && Number(this.store.getters['calc/entryStr']) === 0 && this.store.getters['calc/answer'] !== 0) {
      this.setDispResult(this.store.getters['calc/answer'])
    } else {
      this.setDispEntry(this.store.getters['calc/entryStr'])
    }
  }
}
