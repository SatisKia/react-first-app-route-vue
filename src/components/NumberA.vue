<template>
  <div>
    <div class="div_log1" @click="goOption">
      <span class="span_log1">{{ dispLog }}</span>
    </div>
    <div class="div_log2" @click="goOption">
      <span :class="italicFlag ? 'span_log2_italic' : 'span_log2'">{{ separatedDispStr }}</span>
    </div>
    <div class="div_log1" @click="goOption">
      <span class="span_log1">A = {{ dispAnswer }}&nbsp;&nbsp;M = {{ dispMemory }}</span>
    </div>
    <div class="div_row">
      <div class="button1 div_color_blue" @click="onButtonMAdd">
        <span class="span_font_25 span_color_black">M+</span>
      </div>
      <div class="button1 div_color_blue" @click="onButtonMSub">
        <span class="span_font_25 span_color_black">M-</span>
      </div>
      <div class="button1 div_color_blue" @click="onButtonMRC">
        <span :class="'span_font_25 span_color_' + (memoryRecalled ? 'red' : 'black')">{{ mrcButtonText }}</span>
      </div>
      <div class="button1 div_color_red" @click="onButtonFunction">
        <span class="span_font_25 span_color_white">FNC</span>
      </div>
    </div>
  </div>
</template>

<script>
// import { mapGetters } from 'vuex'
import {
  opTypeSet,
  separatorTypeDash,
  separatorTypeComma
} from '../store/calc'

export default {
  name: 'NumberA',
  props: {
    calcNumberService: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      dispStr: '0',
      dispLog: '',
      dispAnswer: '0',
      dispMemory: '0',
      mrcButtonText: 'MR',
      myMemoryRecalled: this.$store.getters['calc/memoryRecalled']
    }
  },
  computed: {
    // ...mapGetters('calc', ['memoryRecalled', 'italicFlag']),
    memoryRecalled () {
      return this.$store.getters['calc/memoryRecalled']
    },
    italicFlag () {
      return this.$store.getters['calc/italicFlag']
    },
    separatedDispStr () {
      let dispStr = this.dispStr
      if (this.$store.getters['calc/separatorType'] === separatorTypeDash) {
        dispStr = this.calcNumberService.sepString(dispStr, '\'')
      } else if (this.$store.getters['calc/separatorType'] === separatorTypeComma) {
        dispStr = this.calcNumberService.sepString(dispStr, ',')
      }
      return dispStr
    }
  },
  methods: {
    goOption () {
      this.$router.push('/option/number')
    },
    setDispStr (dispStr) {
      this.dispStr = dispStr
    },
    setDispLog (dispLog) {
      this.dispLog = dispLog
    },
    setDispAnswer (dispAnswer) {
      this.dispAnswer = dispAnswer
    },
    setDispMemory (dispMemory) {
      this.dispMemory = dispMemory
    },
    setMrcButtonText (mrcButtonText) {
      this.mrcButtonText = mrcButtonText
    },
    setMemoryRecalled (memoryRecalled) {
      this.myMemoryRecalled = memoryRecalled
    },
    onButtonNumber (func) {
      if (!this.$store.getters['calc/errorFlag']) {
        func()
      }
    },
    onButtonMAdd () {
      this.onButtonNumber(() => {
        this.calcNumberService.addMemory()
      })
    },
    onButtonMSub () {
      this.onButtonNumber(() => {
        this.calcNumberService.subMemory()
      })
    },
    onButtonMRC () {
      this.onButtonNumber(() => {
        if (this.$store.getters['calc/memoryRecalled']) {
          this.calcNumberService.clearMemory()
        } else {
          this.calcNumberService.recallMemory()
        }
      })
    },
    onButtonFunction () {
      this.onButtonNumber(() => {
        this.calcNumberService.setOp(opTypeSet)
        this.$router.push('/function')
      })
    }
  },
  mounted () {
    console.log('NumberA mounted')
  },
  beforeDestroy () {
    console.log('NumberA beforeDestroy')
  }
}
</script>
