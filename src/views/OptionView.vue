<template>
  <div class="option_body">
    <div class="div_return" @click="goBack">
      <span class="span_return">{{ strBack }}</span>
    </div>
    <div class="div_option">
      <fieldset class="checkbox1">
        <label>
          <input type="checkbox" name="checkbox1" v-model="italicFlag" @change="handleChangeItalic" />
          <span class="span_option">&nbsp;{{ strItalic }}</span>
        </label>
      </fieldset>
      <div class="div_space"></div>
      <div>
        <span class="span_option">{{ strSeparator }}:</span>
      </div>
      <fieldset class="radio1">
        <label>
          <input type="radio" name="radio1" :checked="separatorType === separatorTypeNone" @change="handleChangeSeparatorTypeNone" />
          <span class="span_option">&nbsp;{{ strSeparatorNone }}</span>
        </label>
      </fieldset>
      <fieldset class="radio1">
        <label>
          <input type="radio" name="radio1" :checked="separatorType === separatorTypeDash" @change="handleChangeSeparatorTypeDash" />
          <span class="span_option">&nbsp;{{ strSeparatorUpper }}</span>
        </label>
      </fieldset>
      <fieldset class="radio1">
        <label>
          <input type="radio" name="radio1" :checked="separatorType === separatorTypeComma" @change="handleChangeSeparatorTypeComma" />
          <span class="span_option">&nbsp;{{ strSeparatorLower }}</span>
        </label>
      </fieldset>
    </div>
  </div>
</template>

<script>
// import { mapGetters, mapMutations } from 'vuex'
import {
  separatorTypeNone,
  separatorTypeDash,
  separatorTypeComma,
  saveItalicFlag,
  saveSeparatorType
} from '../store/calc'

export default {
  name: 'OptionView',
  props: {
    returnRoute: {
      type: String,
      required: true
    }
  },
  data () {
    return {
      separatorTypeNone,
      separatorTypeDash,
      separatorTypeComma
    }
  },
  computed: {
    // ...mapGetters('calc', ['italicFlag', 'separatorType']),
    italicFlag () {
      return this.$store.getters['calc/italicFlag']
    },
    separatorType () {
      return this.$store.getters['calc/separatorType']
    },
    isEnglish () {
      return this.$store.dispatch('calc/isEnglish')
    },
    strBack () {
      return this.isEnglish ? 'Return' : '戻る'
    },
    strItalic () {
      return this.isEnglish ? 'Display calculation results in italics' : '計算結果をイタリックに'
    },
    strSeparator () {
      return this.isEnglish ? 'Separator' : '桁区切り'
    },
    strSeparatorNone () {
      return this.isEnglish ? 'None' : 'なし'
    },
    strSeparatorUpper () {
      return this.isEnglish ? 'Upper' : '上部'
    },
    strSeparatorLower () {
      return this.isEnglish ? 'Lower' : '下部'
    }
  },
  methods: {
    // ...mapMutations('calc', ['SET_ITALIC_FLAG', 'SET_SEPARATOR_TYPE']),
    SET_ITALIC_FLAG (value) {
      this.$store.commit('calc/SET_ITALIC_FLAG', value)
    },
    SET_SEPARATOR_TYPE (value) {
      this.$store.commit('calc/SET_SEPARATOR_TYPE', value)
    },
    goBack () {
      this.$router.push(`/${this.returnRoute}`)
    },
    handleChangeItalic () {
      console.log('handleChangeItalic')

      this.SET_ITALIC_FLAG(!this.italicFlag)
      this.$store.dispatch('calc/save', saveItalicFlag)
    },
    handleChangeSeparatorTypeNone () {
      console.log('handleChangeSeparatorTypeNone')

      this.SET_SEPARATOR_TYPE(separatorTypeNone)
      this.$store.dispatch('calc/save', saveSeparatorType)
    },
    handleChangeSeparatorTypeDash () {
      console.log('handleChangeSeparatorTypeDash')

      this.SET_SEPARATOR_TYPE(separatorTypeDash)
      this.$store.dispatch('calc/save', saveSeparatorType)
    },
    handleChangeSeparatorTypeComma () {
      console.log('handleChangeSeparatorTypeComma')

      this.SET_SEPARATOR_TYPE(separatorTypeComma)
      this.$store.dispatch('calc/save', saveSeparatorType)
    }
  },
  mounted () {
    console.log('OptionView mounted')
  },
  beforeDestroy () {
    console.log('OptionView beforeDestroy')
  }
}
</script>

<style>
.option_body {
  width: 320px;
  height: 506px;
  text-align: left;
}

.div_return {
  width: 320px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  vertical-align: middle;
  background-color: #2196F3;
}
.span_return {
  font-size: 16px;
  color: #FFFFFF;
}
.div_option {
  width: 300px;
  padding: 10px;
}
.span_option {
  font-size: 15px;
  color: #000000;
}
.div_space {
  height: 10px;
}

.checkbox1 {
  display: flex;
  flex-wrap: wrap;
  gap: .5em 2em;
  border: none;
}
.checkbox1 label {
  display: flex;
  align-items: center;
  gap: 0 .5em;
  position: relative;
  cursor: pointer;
}
.checkbox1 label::before,
.checkbox1 label:has(:checked)::after {
  content: '';
}
.checkbox1 label::before {
  width: 17px;
  height: 17px;
  border-radius: 3px;
  background-color: #E0E0E0;
}
.checkbox1 label:has(:checked)::before {
  background-color: #2196F3;
}
.checkbox1 label:has(:checked)::after {
  position: absolute;
  top: 6px;
  left: 6px;
  transform: rotate(45deg);
  width: 4px;
  height: 8px;
  border: solid #FFFFFF;
  border-width: 0 2px 2px 0;
}
.checkbox1 input {
  display: none;
}

.radio1 {
  display: flex;
  flex-wrap: wrap;
  gap: .3em 2em;
  border: none;
}
.radio1 label {
  display: flex;
  align-items: center;
  gap: 0 .5em;
  position: relative;
  cursor: pointer;
}
.radio1 label::before,
.radio1 label:has(:checked)::after {
  border-radius: 50%;
  content: '';
}
.radio1 label::before {
  width: 18px;
  height: 18px;
  background-color: #E0E0E0;
}
.radio1 label:has(:checked)::after {
  position: absolute;
  top: 50%;
  left: 9px;
  transform: translate(-50%, -50%);
  width: 10px;
  height: 10px;
  background-color: #2196F3;
}
.radio1 input {
  display: none;
}
</style>
