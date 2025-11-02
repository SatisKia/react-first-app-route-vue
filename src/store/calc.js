import MyStorage from '../plugins/Storage.js'

// 演算子の種類
export const opTypeSet = 0
export const opTypeDiv = 1
export const opTypeMul = 2
export const opTypeSub = 3
export const opTypeAdd = 4

// 角度の種類
export const angleTypeRad = 0 // ラジアン
export const angleTypeDeg = 1 // 度
export const angleTypeGrad = 2 // グラジアン

// エラーの種類
export const errorTypeDivideByZero = 0
export const errorTypePositiveInfinity = 1
export const errorTypeNegativeInfinity = 2
export const errorTypeNotANumber = 3

// 桁区切り
export const separatorTypeNone = 0
export const separatorTypeDash = 1
export const separatorTypeComma = 2

// 保存フラグ
export const saveAnswer = 0x00000001
export const saveMemory = 0x00000002
export const saveMemoryRecalled = 0x00000004
export const saveAngleType = 0x00000008
export const saveItalicFlag = 0x00000010
export const saveSeparatorType = 0x00000020

const state = {
  // 計算結果
  answer: 0.0,

  // メモリー
  memory: 0.0,
  memoryRecalled: false,

  // 入力値
  entry: 0.0,
  entryFlag: false,
  entryStr: '0',

  // 演算子
  opFlag: false,
  opType: opTypeSet,
  nextOpType: opTypeSet,

  // 角度
  angleType: angleTypeRad,

  // エラー
  errorFlag: false,
  errorType: -1,

  // オプション
  italicFlag: false,
  separatorType: separatorTypeNone
}

const getters = {
  // 計算結果
  answer: state => state.answer,

  // メモリー
  memory: state => state.memory,
  memoryRecalled: state => state.memoryRecalled,

  // 入力値
  entry: state => state.entry,
  entryFlag: state => state.entryFlag,
  entryStr: state => state.entryStr,

  // 演算子
  opFlag: state => state.opFlag,
  opType: state => state.opType,
  nextOpType: state => state.nextOpType,

  // 角度
  angleType: state => state.angleType,

  // エラー
  errorFlag: state => state.errorFlag,
  errorType: state => state.errorType,

  // オプション
  italicFlag: state => state.italicFlag,
  separatorType: state => state.separatorType
}

const mutations = {
  SET_ANSWER (state, value) {
    state.answer = value
  },
  SET_MEMORY (state, value) {
    state.memory = value
  },
  SET_MEMORY_RECALLED (state, value) {
    state.memoryRecalled = value
  },
  SET_ENTRY (state, value) {
    state.entry = value
  },
  SET_ENTRY_FLAG (state, value) {
    state.entryFlag = value
  },
  SET_ENTRY_STR (state, value) {
    state.entryStr = value
  },
  SET_OP_FLAG (state, value) {
    state.opFlag = value
  },
  SET_OP_TYPE (state, value) {
    state.opType = value
  },
  SET_NEXT_OP_TYPE (state, value) {
    state.nextOpType = value
  },
  SET_ANGLE_TYPE (state, value) {
    state.angleType = value
  },
  SET_ERROR_FLAG (state, value) {
    state.errorFlag = value
  },
  SET_ERROR_TYPE (state, value) {
    state.errorType = value
  },
  SET_ITALIC_FLAG (state, value) {
    state.italicFlag = value
  },
  SET_SEPARATOR_TYPE (state, value) {
    state.separatorType = value
  }
}

const actions = {
  init ({ commit, dispatch }) {
    const storage = new MyStorage()

    // 計算結果
    commit('SET_ANSWER', storage.getNumber('answer', 0.0))

    // メモリー
    commit('SET_MEMORY', storage.getNumber('memory', 0.0))
    commit('SET_MEMORY_RECALLED', storage.getBool('memoryRecalled', false))

    // 入力値
    commit('SET_ENTRY', 0.0)
    commit('SET_ENTRY_FLAG', false)
    commit('SET_ENTRY_STR', '0')

    // 演算子
    commit('SET_OP_FLAG', false)
    commit('SET_OP_TYPE', opTypeSet)
    commit('SET_NEXT_OP_TYPE', opTypeSet)

    // 角度
    commit('SET_ANGLE_TYPE', storage.getNumber('angleType', angleTypeRad))

    // エラー
    commit('SET_ERROR_FLAG', false)
    commit('SET_ERROR_TYPE', -1)

    // オプション
    commit('SET_ITALIC_FLAG', storage.getBool('italicFlag', false))
    commit('SET_SEPARATOR_TYPE', storage.getNumber('separatorType', separatorTypeNone))
  },

  save ({ state }, flag) {
    const storage = new MyStorage()

    if ((flag & saveAnswer) !== 0) {
      storage.setNumber('answer', state.answer)
    }
    if ((flag & saveMemory) !== 0) {
      storage.setNumber('memory', state.memory)
    }
    if ((flag & saveMemoryRecalled) !== 0) {
      storage.setBool('memoryRecalled', state.memoryRecalled)
    }
    if ((flag & saveAngleType) !== 0) {
      storage.setNumber('angleType', state.angleType)
    }
    if ((flag & saveItalicFlag) !== 0) {
      storage.setBool('italicFlag', state.italicFlag)
    }
    if ((flag & saveSeparatorType) !== 0) {
      storage.setNumber('separatorType', state.separatorType)
    }
  },

  isEnglish () {
    const language = (window.navigator.languages && window.navigator.languages[0]) ||
      window.navigator.browserLanguage ||
      window.navigator.language ||
      window.navigator.userLanguage
    return language.substring(0, 2) === 'en'
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
