import CalcService from './CalcService'
import {
  angleTypeRad,
  angleTypeDeg,
  saveAnswer,
  saveMemoryRecalled,
  saveAngleType
} from '../store/calc'

export default class CalcFunctionService extends CalcService {
  constructor (store) {
    super(store)
    this._pi = 3.141592653589793 // 円周率 3.14159265358979323846264
    this._normalize = 0.434294481903251816668 // 1/log(10)
  }

  init () {
    super.init()
    this.angleChanged(this.store.getters['calc/saveAngleType'])
  }

  // 角度の種類
  setAngle (type) {
    this.store.commit('calc/SET_ANGLE_TYPE', type)
    this.store.dispatch('calc/save', saveAngleType)

    this.angleChanged(this.store.getters['calc/angleType'])
  }

  _angleToRad (value) {
    return (this.store.getters['calc/angleType'] === angleTypeRad) ? value : value * this._pi / ((this.store.getters['calc/angleType'] === angleTypeDeg) ? 180.0 : 200.0)
  }

  _radToAngle (value) {
    return (this.store.getters['calc/angleType'] === angleTypeRad) ? value : value * ((this.store.getters['calc/angleType'] === angleTypeDeg) ? 180.0 : 200.0) / this._pi
  }

  angle () {
    return this.store.getters['calc/angleType']
  }

  // 数学関数
  funcSin () {
    this.clearAndSetEntry(Math.sin(this._angleToRad(this.getEntry())))
  }

  funcCos () {
    this.clearAndSetEntry(Math.cos(this._angleToRad(this.getEntry())))
  }

  funcTan () {
    this.clearAndSetEntry(Math.tan(this._angleToRad(this.getEntry())))
  }

  funcArcSin () {
    this.clearAndSetEntry(this._radToAngle(Math.asin(this.getEntry())))
  }

  funcArcCos () {
    this.clearAndSetEntry(this._radToAngle(Math.acos(this.getEntry())))
  }

  funcArcTan () {
    this.clearAndSetEntry(this._radToAngle(Math.atan(this.getEntry())))
  }

  funcLog () {
    this.clearAndSetEntry(Math.log(this.getEntry()))
  }

  funcLog10 () {
    this.clearAndSetEntry(Math.log(this.getEntry()) * this._normalize)
  }

  funcExp () {
    this.clearAndSetEntry(Math.exp(this.getEntry()))
  }

  funcExp10 () {
    this.clearAndSetEntry(Math.exp(this.getEntry() / this._normalize))
  }

  funcSqr () {
    const value = this.getEntry()
    this.clearAndSetEntry(value * value)
  }

  funcSqrt () {
    this.clearAndSetEntry(Math.sqrt(this.getEntry()))
  }

  funcInt () {
    try {
      let tmp = this.getEntry()
      if (tmp < 0.0) {
        tmp = Math.ceil(tmp)
      } else {
        tmp = Math.floor(tmp)
      }
      this.clearAndSetEntry(tmp)
    } catch (e) {
    }
  }

  setOp () {
    this.store.commit('calc/SET_ANSWER', this.getEntry())
    this.setDispAnswer(this.store.getters['calc/answer'])

    this.setEntry(this.store.getters['calc/answer'])
    this.updateEntryStr(true)
    this.setDispStr(true)

    this.store.commit('calc/SET_OP_FLAG', true) // 次に数値入力ボタンが押された場合にprocOpが発動するように

    this.setMemoryRecalled(false)
    this.store.dispatch('calc/save', saveAnswer | saveMemoryRecalled)
  }
}
