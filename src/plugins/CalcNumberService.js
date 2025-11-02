import CalcService from './CalcService'
import {
  opTypeSet,
  opTypeDiv,
  opTypeMul,
  opTypeSub,
  opTypeAdd,
  errorTypeDivideByZero,
  saveAnswer,
  saveMemoryRecalled
} from '../store/calc'

export default class CalcNumberService extends CalcService {
  init () {
    super.init()
  }

  // 入力値の操作
  delEntry () {
    this.updateEntryStr(false)
    if (this.store.getters['calc/entryStr'].length === 1) {
      this.store.commit('calc/SET_ENTRY_STR', '0')
    } else {
      this.store.commit('calc/SET_ENTRY_STR', this.store.getters['calc/entryStr'].substring(0, this.store.getters['calc/entryStr'].length - 1))
    }
    this.setDispStr(false)

    this.setMemoryRecalled(false)
    this.store.dispatch('calc/save', saveMemoryRecalled)
  }

  addNumber (chr) {
    this.procOp()
    this.updateEntryStr(false)
    if (this.store.getters['calc/entryStr'].indexOf('.') >= 0) {
      this.store.commit('calc/SET_ENTRY_STR', this.store.getters['calc/entryStr'] + chr)
    } else if (Number(this.store.getters['calc/entryStr']) === 0.0) {
      this.store.commit('calc/SET_ENTRY_STR', chr)
    } else {
      this.store.commit('calc/SET_ENTRY_STR', this.store.getters['calc/entryStr'] + chr)
    }
    this.setDispStr(false)

    this.setMemoryRecalled(false)
    this.store.dispatch('calc/save', saveMemoryRecalled)
  }

  addPoint () {
    this.procOp()
    this.updateEntryStr(false)
    if (!(this.store.getters['calc/entryStr'].indexOf('.') >= 0)) {
      this.store.commit('calc/SET_ENTRY_STR', this.store.getters['calc/entryStr'] + '.')
    }
    this.setDispStr(false)

    this.setMemoryRecalled(false)
    this.store.dispatch('calc/save', saveMemoryRecalled)
  }

  // 符号反転
  negative () {
    this.clearAndSetEntry(0.0 - this.getEntry())
  }

  // 演算の予約
  setOp (type) {
    this.store.commit('calc/SET_OP_FLAG', true)
    this.store.commit('calc/SET_NEXT_OP_TYPE', type)
    this.procOp() // 前回の演算を実行

    if (type === opTypeSet) {
      this.setEntry(this.store.getters['calc/answer']) // 計算結果をセット
      this.updateEntryStr(true)
      this.store.commit('calc/SET_OP_FLAG', true) // 次に数値入力ボタンが押された場合にprocOpが発動するように
    }
    this.setDispStr(true)

    this.setMemoryRecalled(false)
    this.store.dispatch('calc/save', saveMemoryRecalled)
  }

  // 演算の実行
  procOp () {
    if (this.store.getters['calc/opFlag']) {
      console.log('procOp ' + this.store.getters['calc/opType'])
      if (this.store.getters['calc/opType'] === opTypeSet) {
        this.store.commit('calc/SET_ANSWER', this.getEntry())
        this.store.dispatch('calc/save', saveAnswer)
      } else if (this.store.getters['calc/opType'] === opTypeDiv) {
        const value = this.getEntry()
        if (value === 0.0) {
          this.store.commit('calc/SET_ERROR_FLAG', true)
          this.store.commit('calc/SET_ERROR_TYPE', errorTypeDivideByZero)
          this.errorChanged(this.store.getters['calc/errorFlag'])
        } else {
          this.store.commit('calc/SET_ANSWER', this.store.getters['calc/answer'] / value)
          this.store.dispatch('calc/save', saveAnswer)
        }
      } else if (this.store.getters['calc/opType'] === opTypeMul) {
        this.store.commit('calc/SET_ANSWER', this.store.getters['calc/answer'] * this.getEntry())
        this.store.dispatch('calc/save', saveAnswer)
      } else if (this.store.getters['calc/opType'] === opTypeSub) {
        this.store.commit('calc/SET_ANSWER', this.store.getters['calc/answer'] - this.getEntry())
        this.store.dispatch('calc/save', saveAnswer)
      } else if (this.store.getters['calc/opType'] === opTypeAdd) {
        this.store.commit('calc/SET_ANSWER', this.store.getters['calc/answer'] + this.getEntry())
        this.store.dispatch('calc/save', saveAnswer)
      }
      if (this.store.getters['calc/errorFlag']) {
        return
      }
      this.setDispAnswer(this.store.getters['calc/answer'])

      if (this.store.getters['calc/opType'] !== opTypeSet && this.store.getters['calc/nextOpType'] === opTypeSet) {
        this.updateEntryStr(true)
        this.addDispLog(this.getEntry())
      } else {
        if (this.store.getters['calc/nextOpType'] === opTypeSet) {
          this.clearDispLog()
        } else {
          this.setDispLog(this.store.getters['calc/answer'], this.store.getters['calc/nextOpType'])
        }
      }

      // 計算が終わったらクリア
      this.setEntry(0.0)
      this.store.commit('calc/SET_ENTRY_STR', '0')

      this.store.commit('calc/SET_OP_FLAG', false)
      this.store.commit('calc/SET_OP_TYPE', this.store.getters['calc/nextOpType'])
    }
  }
}
